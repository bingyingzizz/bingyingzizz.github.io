# imp.pid-projective-free · implication · draft translation

prop.projective-module-summand + thm.mod-enough-projectives + thm.pid-free-submodule ⇒ thm.pid-projective-free

Embed a projective module into a free module, then use freeness of submodules over a PID

Free modules are projective; see `thm.mod-enough-projectives`. Conversely suppose $P$ is projective. By `prop.projective-module-summand`, there exist a free module $L$ and module homomorphisms $s:P\to L$ and $q:L\to P$ such that $qs=1_P$. Thus $s$ is injective and $P$ is isomorphic to the submodule $s(P)$ of the free module $L$. By `thm.pid-free-submodule` this submodule is free, so $P$ is free. The zero module has the empty basis.

[Chinese original](./imp.pid-projective-free.md)
