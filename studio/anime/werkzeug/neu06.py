import json
ns={}; exec(open('kampf06.py').read().replace("json.dump","(lambda *a,**k:None)"),ns); K,L,O,ST=ns['K'],ns['L'],ns['O'],ns['ST']
N=[('06_stampft',f"{L}, punching the water, fist in foreground, foreshortening, huge water splash, green shockwave, angry, looking at viewer, from below, {O}",11),
('06_stampft2',"giant white furry fist hitting water, close-up, huge circular splash, green light, green shockwave, flying stones, no face, dusk",12),
('08_tritt',f"{K}, flying side kick, sandals, full body, side view, motion blur, red aura trail, speed lines, dusk sky, dynamic pose",11),
('09_treffer',f"{L}, head turned to side, eyes closed, clenched teeth, pain, impact flash, face focus, black mane shadow, red light, dark background, sharp contrast",12),
('14_faust',"white furry clenched fist, close-up, claws, green lightning around fist, glowing green energy, dark background, front view, no face, no humans",13),
('20_risse',f"{L}, upper body, roaring at sky, glowing green cracks on chest and arms, green light bursting out, power up, floating rocks, dark storm clouds, from below",14)]
json.dump([dict(name=n,prompt=p+', '+ST,seed=q) for n,p,q in N],open('k06n.json','w'),indent=1)
