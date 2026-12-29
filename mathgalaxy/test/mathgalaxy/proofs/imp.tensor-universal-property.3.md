# 从基向量对线性延拓并与商空间模型比较
`imp.tensor-universal-property` · 推出 · strong 边 · 根 `../`

`def.tensor-product-vs` 张量积（向量空间） + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `prop.module-tensor-universal` 张量积对双线性映射万有 + `prop.basis-unique-expansion` 基的唯一表示判据 → `thm.tensor-universal-property` 张量积的万有性质

**比较模型。** 在 `prop.module-tensor-universal` 中取系数环为域 $K$。由此得到的模张量积 $T$ 与上述按基构造的空间 $S$ 都表示双线性映射。将 $T$ 的纯张量映射代入 $S$ 的万有性质，得到唯一线性映射 $S\to T$，它保持每个纯张量。反向同理得到 $T\to S$。两种复合与恒等映射在纯张量上相同，由唯一性即为恒等。取两个不同的基模型作同样比较，也得到唯一保持纯张量的同构。
