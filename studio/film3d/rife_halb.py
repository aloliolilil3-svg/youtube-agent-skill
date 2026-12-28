"""rife_halb.py ONNX-PAKETORDNER rife49.onnx ZIEL.onnx → schnelle Fassung: Bewegung wird bei halber Größe geschätzt, verschoben werden aber die VOLLEN Bilder (scharf wie das Original, etwa 4× schneller)"""
import sys; sys.path.insert(0, sys.argv[1])
import onnx; from onnx import helper as h, TensorProto as T, numpy_helper as nh; import numpy as np
m = onnx.load(sys.argv[2]); g = m.graph; N = g.node; gs = [n for n in N if n.op_type == 'GridSample'][-2:]; mask = [n for n in N if n.op_type == 'Sigmoid'][0].output[0]; ga, gb = gs[0].input[1], gs[1].input[1]
weg = {'img0', 'img1'}
for n in N: n.input[:] = [i + '_h' if i in weg else i for i in n.input]
att = {a.name: h.get_attribute_value(a) for a in gs[0].attribute}; ini = lambda n, v, t: g.initializer.append(nh.from_array(np.array(v, t), n)); ini('q_sc_d', [1, 1, .5, .5], np.float32); ini('q_sc_u', [1, 1, 2, 2], np.float32); ini('q_eins', 1.0, np.float32)
vor = [h.make_node('AveragePool', [i], [i + '_h'], kernel_shape=[2, 2], strides=[2, 2]) for i in ('img0', 'img1')]; nach = []
for k, (gr, im) in enumerate(((ga, 'img0'), (gb, 'img1'))):
    nach += [h.make_node('Transpose', [gr], [f'q_t{k}'], perm=[0, 3, 1, 2]), h.make_node('Resize', [f'q_t{k}', '', 'q_sc_u'], [f'q_r{k}'], mode='linear', coordinate_transformation_mode='align_corners' if att.get('align_corners', 0) else 'half_pixel'),
             h.make_node('Transpose', [f'q_r{k}'], [f'q_g{k}'], perm=[0, 2, 3, 1]), h.make_node('GridSample', [im, f'q_g{k}'], [f'q_w{k}'], **{**att, 'mode': 'bicubic'})]
nach += [h.make_node('Resize', [mask, '', 'q_sc_u'], ['q_m'], mode='linear', coordinate_transformation_mode='half_pixel'), h.make_node('Mul', ['q_w0', 'q_m'], ['q_a']), h.make_node('Sub', ['q_eins', 'q_m'], ['q_n']), h.make_node('Mul', ['q_w1', 'q_n'], ['q_b']), h.make_node('Add', ['q_a', 'q_b'], ['voll'])]
alle = vor + list(N) + nach; brauch = {'voll'}; keep = []
for n in reversed(alle):
    if brauch & set(n.output): keep.append(n); brauch |= set(n.input)
del g.node[:]; g.node.extend(reversed(keep)); del g.output[:]; g.output.append(h.make_tensor_value_info('voll', T.FLOAT, [1, 3, None, None])); print(att, len(g.node)); onnx.checker.check_model(m); onnx.save(m, sys.argv[3])
