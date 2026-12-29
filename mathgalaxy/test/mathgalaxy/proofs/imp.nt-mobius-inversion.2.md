# 反演：交换求和次序，内层只剩 $n/m=1$
`imp.nt-mobius-inversion` · 推出 · strong 边 · 根 `../`

`def.dirichlet-convolution` Dirichlet 卷积 + `thm.mu-sum` Möbius 和的恒等式 + `prop.dirichlet-convolution-laws` Dirichlet 卷积的运算律与积性 → `thm.mobius-inversion` Möbius 反演

反之，假设反演式成立。代入并将每个因数写成 $e=dm$ 得
$$\sum_{e\mid n}f(e)=\sum_{e\mid n}\sum_{d\mid e}\mu(d)g(e/d)=\sum_{m\mid n}g(m)\sum_{d\mid n/m}\mu(d)=g(n).$$
两次都用了 $\mu * \mathbf1 = \varepsilon$。
