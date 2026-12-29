# 借二次子域从反交换生成元构造一组基
`imp.four-dimensional-division-quaternion` · 推出 · strong 边 · 根 `../`

`def.quaternion-algebra` 广义四元数代数 + `def.division-algebra` 除法代数 + `cor.linear-full-rank` 秩与单满射判据 + `thm.dimension` 维数良定义 + `prop.basis-unique-expansion` 基的唯一表示判据 + `def.field-extension` 域扩张 + `prop.quaternion-model` 四元数代数的构造与唯一性 + `def.ring-center` 环的中心 → `thm.four-dimensional-division-quaternion` 四维中心除代数是四元数代数

取 $x\in D\setminus F$。因维数有限，$F[x]$ 是有限维交换整环，乘任一非零元均单射，由等维有限维空间的满秩判据，乘法映射也满射，故每个非零元有逆，得到域 $F(x)$。由乘法结合律，左乘给出 $D$ 上的左 $F(x)$-向量空间结构。任一 $F$-基仍在 $F(x)$ 上张成 $D$。取一组有限左基 $e_1,\ldots,e_m$，再取 $F(x)$ 在 $F$ 上的基 $c_1,\ldots,c_d$。先按 $e_k$ 展开，再把每个左系数按 $c_l$ 展开，两次展开均唯一，由基

> 续见 proofs/imp.four-dimensional-division-quaternion.2.md
