# imp.operator-algebra-proof · implication · draft translation

def.bounded-operator + prop.linear-hom-operations + prop.operator-norm + def.norm ⇒ prop.operator-algebra

Successive use of operator norm bounds and expansion of the composition increment

The composition $v\circ u$ is a linear map from $E$ to $G$, and for every $x\in E$ we have

$$\|v(ux)\|\le\|v\|\|ux\|\le\|v\|\|u\|\|x\|.$$

Thus the composition is bounded. Taking the supremum over the closed unit ball gives $\|vu\|\le\|v\|\|u\|$; when the domain is the zero space, both sides are also zero.

Pointwise calculation shows that composition is linear in each factor separately. At a fixed $(v,u)$, the increment satisfies

$$\|(v+k)(u+h)-vu\|\le\|v\|\|h\|+\|k\|\|u\|+\|k\|\|h\|,$$

> continued in proofs/imp.operator-algebra-proof.en.2.md
