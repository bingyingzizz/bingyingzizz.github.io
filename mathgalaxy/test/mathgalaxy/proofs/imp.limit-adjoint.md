# 用锥的表示性质识别伴随
`imp.limit-adjoint` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `def.adjoint` 伴随函子 + `def.cone` 锥 + `def.limit` 极限/余极限 + `thm.lim-functor` 极限的函子性 + `prop.adjunction-opposite` 伴随的对偶 → `prop.limit-adjoint` 极限即伴随

选定各图的极限锥，由极限的函子性得到函子 $R$。把 $g:X\to RD$ 送到投影族 $(\pi_i^Dg)_i$。锥正是自然变换 $\Delta X\to D$，故极限泛性质使此对应为双射。预合成显然保持对应，而对 $\alpha:D\to E$ 有 $\pi_i^E R(\alpha)=\alpha_i\pi_i^D$，所以双射对两个变量都自然，即 $\Delta\dashv R$。

反之，若有右伴随 $R$，令 $1_{RD}$ 对应于锥 $\varepsilon_D:\Delta RD\to D$。由对 $X$ 的自然性，任意 $g:X\to RD$ 对应于 $\varepsilon_D\Delta g$。双射恰说每个锥唯一地经此锥分解，故 $RD$ 是极限。将底范畴和指标范畴同时换成反范畴，锥变成余锥，由 `prop.adjunction-opposite`，右伴随变成左伴随，即得余极限的断言。
