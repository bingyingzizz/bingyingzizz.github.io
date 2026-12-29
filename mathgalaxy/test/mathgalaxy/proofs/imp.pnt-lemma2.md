# 只剩 $k\ge2$ 的尾巴：$O(\sqrt{x}\log x)$
`imp.pnt-lemma2` · 推出 · strong 边 · 根 `../`

`lem.psi-theta-sum` ψ 与 θ 的分组恒等式 + `lem.primorial-bound` 素数乘积的上界 → `lem.psi-theta-asymptotic` ψ 与 θ 的差是 o(x)

由 `lem.psi-theta-sum`，$\psi(x)-\theta(x)=\sum_{k\ge2}\theta(x^{1/k})$。各项非负，非零项满足 $x^{1/k}\ge2$，即 $k\le\log_2x$，故至多有 $\log_2x$ 项。又 $\theta$ 单调不减，$x^{1/k}\le\sqrt x$。由 `lem.primorial-bound` 得 $\theta(\sqrt x)\le\sqrt x\log4$，因此对 $x\ge1$ 有
$$0\le\psi(x)-\theta(x)\le(\log_2x)\,\theta(\sqrt x)\le2\sqrt x\log x=o(x).$$

将差除以 $x$ 后趋于零，所以 $\psi(x)/x$ 与 $\theta(x)/x$ 之一趋于 $1$ 当且仅当另一个也趋于 $1$。∎
