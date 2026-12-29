# imp.derived-long-exact · implication · draft translation

Denote the original sequence by $K\xrightarrow fL\xrightarrow gM$. By `thm.k-plus-injectives`, choose bounded below termwise injective replacements $a:K\to I$ and $b:L\to J$. By `prop.quasi-iso-precompose-injective`, there are $u:I\to J$ and $h$ such that $bf-ua=dh+hd$. We then have the cone map
$$T:M(f)\to M(u),\qquad (x,y)\mapsto(ax,by+hx).$$
Expanding by `def.mapping-cone`, the commutation condition for the second component is exactly $uax+dhx=bfx-hdx$, and the condition for the first component follows from $a$ being a cochain map. This morphism connects the two short exact sequences of cones, with left and right components $b,a[1]$, respectively. In the commutative diagram of `thm.long-exact`, take the five t

> continued in proofs/imp.derived-long-exact.en.3.md
