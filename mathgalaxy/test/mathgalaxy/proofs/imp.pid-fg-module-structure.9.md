# 对关系子模取适配基，再由逐层维数恢复不变因子
`imp.pid-fg-module-structure` · 推出 · strong 边 · 根 `../`

`prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `thm.pid-submodule-adapted-basis` 主理想整环上子模的适配基 + `thm.first-iso-module` 模的第一同构定理 + `prop.isomorphism-dimension` 同构的维数判据 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.pid-prime-maximal` PID 的非零素理想是极大理想 + `prop.prime-ideal` 素理想与极大理想 → `thm.pid-fg-module-structure` PID 上有限生成模的结构

最后考察 $K_p$-向量空间 $M/pM$。模同构也在这些商上诱导线性同构。每个自由坐标模去 $pR$ 后贡献一维。对循环商 $R/(d_i)$，从 $R$ 映到该分量再模去 $p$ 的倍数，所得满射的核是 $(d_i)+(p)$。若 $p\mid d_i$，核等于 $(p)$，商同构于 $K_p$，贡献一维。否则核严格包含极大理想 $(p)$，故等于 $R$，贡献零维。所以 

> 续见 proofs/imp.pid-fg-module-structure.10.md
