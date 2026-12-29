# 检验差与数乘的封闭性
`dep.modulehom-submodule` · 推出 · strong 边 · 根 `../`

`def.module-hom` 模同态 + `def.module-kernel` 模同态的核 + `def.module-image` 模同态的像 + `def.submodule` 子模 → `prop.module-kernel-image` 核与像的子模性质

设 $f : M \to N$ 是 $R$-模同态。$f(0)=0$ 故 $0\in \ker f$；若 $x, y \in \ker f$、$r \in R$，则 $f(x-y)=0$、$f(rx) = r f(x) = 0$，故 $\ker f \le M$ 是子模。同理，对定义域中任意 $x, y$， $f(x-y) = f(x)-f(y)$ 仍在像里、$r f(x) = f(rx)$ 仍在像里，且 $0 = f(0)$ 在像里，故 $\operatorname{im} f \le N$ 是子模。

若 $f$ 是单射，则 $f(x)=0=f(0)$ 推出 $x=0$，故 $\ker f=\{0\}$。反过来设 $\ker f=\{0\}$。若 $f(x)=f(y)$，则 $f(x-y)=0$，故 $x-y\in\ker f$，从而 $x=y$，即 $f$ 是单射。

> 所证结论：模同态的核与像分别是定义域与陪域的子模，核为零当且仅当该同态是单射。
