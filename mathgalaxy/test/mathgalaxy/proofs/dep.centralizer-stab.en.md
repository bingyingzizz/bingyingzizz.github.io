# dep.centralizer-stab · implication · reviewed translation

def.stabilizer + def.group-action + def.centralizer + def.orbit ⇒ prop.centralizer-stabilizer

Rewrite the fixed-point condition for conjugation as commutation

For the conjugation action put $g\cdot x=gxg^{-1}$. The identity fixes every element, and $(gh)x(gh)^{-1}=g(hxh^{-1})g^{-1}$, so this is a group action. Thus $g\in G_x$ if and only if $gxg^{-1}=x$, or equivalently $gx=xg$. By definition of the centralizer, this says precisely that $g\in C_G(x)$.

When a group $G$ acts on itself by conjugation, the stabilizer of an element $x$ is $C_G(x)$.

The centralizer can be defined independently by commutation or understood as the stabilizer under conjugation.

[Chinese original](./dep.centralizer-stab.md)
