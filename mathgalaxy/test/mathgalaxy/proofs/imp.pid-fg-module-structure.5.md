# 对关系子模取适配基，再由逐层维数恢复不变因子
`imp.pid-fg-module-structure` · 推出 · strong 边 · 根 `../`

`prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `thm.pid-submodule-adapted-basis` 主理想整环上子模的适配基 + `thm.first-iso-module` 模的第一同构定理 + `prop.isomorphism-dimension` 同构的维数判据 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.pid-prime-maximal` PID 的非零素理想是极大理想 + `prop.prime-ideal` 素理想与极大理想 → `thm.pid-fg-module-structure` PID 上有限生成模的结构

任取素元 $p$。由素元的整除性质，$(p)$ 是素理想。这个非零素理想在主理想整环中极大，由极大理想的商域判据，$K_p=R/(p)$ 是域。对 $j\ge1$ 令
$$M[p^j]=\{u:p^ju=0\},\qquad c_j(p)=\dim_{K_p}p^{j-1}M[p^j].$$
这个像被 $p$ 消去，所以若两个标量模 $p$ 同余，它们在像上的作用相同。这就给出了 $K_p$ 向量空间结构。模同构在这些像上诱导

> 续见 proofs/imp.pid-fg-module-structure.6.md
