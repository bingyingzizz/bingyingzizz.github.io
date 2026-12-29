# imp.int-ring · implication · draft translation

def.int + thm.nat-arith-laws + prop.nat-well-order + prop.nat-order-arithmetic ⇒ thm.int-ring

The quotient construction and the laws of arithmetic in $\mathbb{N}$ $\implies$ $\mathbb{Z}$ is an integral domain

**Equivalence relation.** Reflexivity and symmetry follow from commutativity of addition. If $a+d=b+c$ and $c+f=d+e$, adding and cancelling $c+d$ gives $a+f=b+e$, proving transitivity.

**Well-defined operations.** Suppose $[a,b] = [a',b']$ and $[c,d] = [c',d']$, that is, $a + b' = a' + b$ and $c + d' = c' + d$. Adding and rearranging gives $(a+c) + (b'+d') = (a'+c') + (b+d)$, so addition is well defined.

> continued in proofs/imp.int-ring.en.2.md
