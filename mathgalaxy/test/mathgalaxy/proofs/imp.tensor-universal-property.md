# 从基向量对线性延拓并与商空间模型比较
`imp.tensor-universal-property` · 推出 · strong 边 · 根 `../`

`def.tensor-product-vs` 张量积（向量空间） + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `prop.module-tensor-universal` 张量积对双线性映射万有 + `prop.basis-unique-expansion` 基的唯一表示判据 → `thm.tensor-universal-property` 张量积的万有性质

**按给定基构造。** 设 $(e_i)$、$(f_j)$ 分别为 $V,W$ 的基。符号 $e_i\otimes f_j$ 是题设张量积的一组基，形式和均仅有有限项非零。对双线性映射 $B$ 定义

$$\widetilde B\left(\sum_{i,j}c_{ij}e_i\otimes f_j\right)=\sum_{i,j}c_{ij}B(e_i,f_j).$$

坐标唯一，故此式良定义且线性。若 $v=\sum_i x_ie_i$、$w=\sum_j y_jf_j$，则 $v\otimes w=\sum_{i,j}x_iy_j e_i\otimes f_j$，代入后由双线性得 $\widetilde B(v\otimes w)=B(v,w)$。这条等式在基向量上已决定全部取值，因而延拓唯一。

> 续见 proofs/imp.tensor-universal-property.2.md
