# 取极小左理想并用 Schur 引理
`imp.wedderburn-simple` · 推出 · strong 边 · 根 `../`

`def.simple-algebra` 单代数 + `prop.annihilator-two-sided` 零化子是双边理想 + `thm.schur-lemma` Schur 引理 + `thm.burnside-surjectivity` 半单表示的双中心化子定理 + `def.division-algebra` 除法代数 + `def.free-module` 自由模 + `prop.end-regular-left` 左正则模的自同态环 + `prop.endomorphisms-finite-power-matrix` 有限直和的自同态环是矩阵环 + `cor.schur-scalar` 代数闭域上的 Schur 推论 → `thm.wedderburn-simple` 单代数的 Wedderburn 结构定理

基也生成左 $D$-模 $V$。若生成元之间有非平凡的左线性关系 $\sum_i d_i v_i=0$，取 $d_j\ne0$，左乘 $d_j^{-1}$ 即可用其余生成元表示 $v_j$。逐次删去这样的生成元，有限步后得到一组基。于是 $V$ 

> 续见 proofs/imp.wedderburn-simple.5.md
