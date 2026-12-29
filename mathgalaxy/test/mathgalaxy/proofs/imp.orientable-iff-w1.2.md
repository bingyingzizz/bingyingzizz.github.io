# 用转移矩阵的行列式符号识别定向障碍
`imp.orientable-iff-w1` · 推出 · strong 边 · 根 `../`

`def.stiefel-whitney-class` Stiefel–Whitney 类 + `def.transition-function` 转移函数 + `def.structure-group` 结构群 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.volume-form-orientation` 体积与定向 → `prop.orientable-iff-w1` 定向与 w1 消失

对一般秩，逐次取实直线射影丛并在每步对商丛重复。仿紧性保证从属单位分解，将各片内积加权相加即可取正交补，最终拉回丛为线丛直和。每步模二上同调拉回单射，因为典范线丛第一类的各次幂从零次至纤维维数在每个实射影纤维上给出基，可用 Leray–Hirsch 定理（这里引用实射影空间上同调及该定理）。分裂后两类按直和相加且在线丛上相同，故原来就相同。

> 续见 proofs/imp.orientable-iff-w1.3.md
