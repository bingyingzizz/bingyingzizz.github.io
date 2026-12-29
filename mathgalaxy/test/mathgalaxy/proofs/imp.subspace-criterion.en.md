# imp.subspace-criterion · implication · draft translation

def.subspace + prop.vector-scalar-laws + def.vector-space ⇒ prop.subspace-criterion

Use nonemptiness to obtain zero, then recover the operations

By `prop.vector-scalar-laws`, $(-1)u=-u$ and $0_Ku=0_V$. A subspace is closed under scalar multiplication and addition, so it contains $cu+v$. Conversely, first choose $u\in U$ and set $c=-1,v=u$ to obtain $0\in U$. Then take $c=1$ and $v=0$ in turn to obtain closure under addition and scalar multiplication, respectively.

In a subspace, taking $c=-1$ allows subtraction. Given closure under subtraction and scalar multiplication, we can form $v-(-1)u$ and also obtain $u-u=0$. Thus we have a subspace.

> continued in proofs/imp.subspace-criterion.en.2.md
