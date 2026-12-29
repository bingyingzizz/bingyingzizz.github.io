# 考察约化同调的生成元
`imp.degree-laws` · 推出 · strong 边 · 根 `../`

`def.degree` 映射的度 + `thm.sphere-homology` 球面的同调 + `prop.reduced-homology-properties` 约化同调的函子性 → `prop.degree-laws` 度的基本性质

由 `thm.sphere-homology`，$\widetilde H_{n-1}(S^{n-1};\mathbb Z)$ 是无限循环群，$n=1$ 时也如此。于是 $f_*u$ 唯一写成 $du$，这就是 `def.degree` 中的整数。另一个生成元只有 $-u$，而 $f_*(-u)=-f_*u=d(-u)$，故同一整数给出两种选择下的度。

以下各条都由 `prop.reduced-homology-properties` 得到。约化同调保持复合与恒等，故 $(g\circ f)_*u=g_*((\deg f)u)=(\deg f)(\deg g)u$，而 $1_*u=u$。同伦映射诱导同一个 $f_*$，因而度相等。常值映射诱导零同态，故度为零。
