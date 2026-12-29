# imp.preimage-operations · implication · draft translation

def.preimage + def.union-inter + def.diff-complement + ax.ext ⇒ prop.preimage-operations

Checking by membership that preimages commute with set operations

By `def.preimage` and `def.union-inter`, for any $x\in X$, $x\in f^{-1}(\bigcup_i B_i)$ is equivalent to the existence of $i$ such that $f(x)\in B_i$, or equivalently to the existence of $i$ such that $x\in f^{-1}(B_i)$. This is precisely $x\in\bigcup_i f^{-1}(B_i)$. When the index set is empty, the existential condition is always false, and both sides of the equality are empty.

> continued in proofs/imp.preimage-operations.en.2.md
