# 用可逆类乘法重排周期和
`imp.dirichlet-orthogonality-translation` · 推出 · strong 边 · 根 `../`

`def.dirichlet-character` Dirichlet 特征标 + `prop.dirichlet-multiplicative` Dirichlet 特征标的完全积性 + `prop.zmodn-units` 剩余类环的单位群 → `cor.dirichlet-orthogonality` Dirichlet 特征标的正交性

若 $\chi\ne\psi$，由于两者在不与 $n$ 互素的整数上都为零，存在与 $n$ 互素的 $b$ 使 $\chi(b)\ne\psi(b)$。又 $|\psi(b)|=1$，故 $\lambda(b)=\chi(b)/\psi(b)\ne1$。因为 $[b]$ 可逆，映射 $[a]\mapsto[ba]$ 是模 $n$ 剩余类的双射，所以
$$S=\sum_{a=1}^n\lambda(ba)=\lambda(b)S.$$
因此 $S=0$。取 $\psi=\chi_0$ 就得到非主特征标的周期和为零。
