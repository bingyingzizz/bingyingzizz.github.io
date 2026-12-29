# 补模引理（Zorn，和映射单射）与像引理
`imp.semisimple-middle-exact-sequence-splits` · 推出 · strong 边 · 根 `../`

`def.semisimple-module` 半单模 + `def.simple-module` 单模 + `def.module-internal-direct-sum` 模的内直和 + `def.submodule` 子模 + `def.module-hom` 模同态 + `def.exact-sequence` 一般正合列 + `def.split-exact` 分裂短正合列 + `lem.zorn` Zorn 引理 → `prop.semisimple-middle-exact-sequence-splits` 中间项半单的短正合列分裂

**(1)** 即引理 A。**(2)** 取 $N=f(M')$：$M=f(M')\oplus C$。$g|_C$ 是单射（$C\cap\ker g=C\cap f(M')=0$）也是满射（$g(M)=g(f(M')+C)=g(C)$），记 $s=(g|_C)^{-1}:M''\to C\subseteq M$（模同态），$g\circ s=\mathrm{id}$。映射 $M'\oplus M''\to M$，$(a,b)\mapsto f(a)+s(b)$ 是同构：若 $f(a)+s(b)=0$，作用 $g$ 得 $b=0$，再由 $f$ 单得 $a=0$；满性由 $M=f(M')\oplus C$。它与包含/投影交换，故短正合列同构于直和列，即分裂。**(3)** $g$ 是 $M\to M''$ 的满射，由引理 B，$M''$ 半单；投影 $M=f(M')\oplus C\to f(M')$ 是满射，

> 续见 proofs/imp.semisimple-middle-exact-sequence-splits.6.md
