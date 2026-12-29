# imp.coinvariants-tensor · implication · draft translation

Define $R\times M\to M_G$ by $(r,m)\mapsto r[m]$. For a group-ring element $a=\sum_g a_g g$, scalar action on the trivial right group-ring module is $ra=r\sum_g a_g$, and $[am]=(\sum_g a_g)[m]$, so the map is balanced. The universal property of the tensor product gives $R\otimes_{R[G]} M\to M_G$. In the reverse direction set $[m]\mapsto1\otimes m$; by $1\otimes(gm-m)=1g\otimes m-1\otimes m=0$, this is well-defined. The two constructions are natural and inverse. By `prop.tensor-right-exact`, the tensor functor is right exact, hence coinvariants are right exact.

[Chinese original](./imp.coinvariants-tensor.md)
