# imp.preimage-operations · implication · reviewed translation

def.preimage + def.union-inter + def.diff-complement + ax.ext ⇒ prop.preimage-operations

Checking by membership that preimages commute with set operations

By `def.preimage` and `def.union-inter`, for any $x\in X$, $x\in f^{-1}(\bigcup_i B_i)$ is equivalent to the existence of an $i$ with $f(x)\in B_i$, that is, of an $i$ with $x\in f^{-1}(B_i)$. This is exactly $x\in\bigcup_i f^{-1}(B_i)$. When the index set is empty, the existence condition is always false, and both sides of the equation are the empty set.

> continued in proofs/imp.preimage-operations.en.2.md
