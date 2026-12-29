# 用可逆类乘法重排周期和
`imp.dirichlet-orthogonality-translation` · 推出 · strong 边 · 根 `../`

`def.dirichlet-character` Dirichlet 特征标 + `prop.dirichlet-multiplicative` Dirichlet 特征标的完全积性 + `prop.zmodn-units` 剩余类环的单位群 → `cor.dirichlet-orthogonality` Dirichlet 特征标的正交性

记 $\lambda(a)=\chi(a)\overline{\psi(a)}$，$S=\sum_{a=1}^n\lambda(a)$。这个函数只依赖于 $a$ 模 $n$ 的剩余类，并且由 `prop.dirichlet-multiplicative` 满足 $\lambda(ab)=\lambda(a)\lambda(b)$。

若 $\chi=\psi$，则 $a$ 与 $n$ 互素时 $\lambda(a)=|\chi(a)|^2=1$，其余各项为零。由 `prop.zmodn-units`，非零项恰有 $\varphi(n)$ 个，故 $S=\varphi(n)$。

> 续见 proofs/imp.dirichlet-orthogonality-translation.2.md
