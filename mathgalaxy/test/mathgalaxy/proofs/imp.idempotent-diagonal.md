# 把像的基与核的基依次排在一起
`imp.idempotent-diagonal` · 推出 · strong 边 · 根 `../`

`prop.idempotent-splitting` 幂等算子与有序直和分解 + `thm.vsbasis` 基扩充定理 + `prop.operator-minimal-polynomial` 算子极小多项式的存在唯一性与整除判据 + `thm.matrix-linear-map` 线性映射 ⟷ 矩阵 → `cor.idempotent-diagonal` 幂等算子的对角形

由幂等算子的直和分解，像与核互补。用基扩充定理分别取像和核的基并依次拼接。两项生成全空间，且线性关系按两项分开后各为零，再由各自的线性无关性知全部系数为零。因此拼接得到基。$P$ 固定前一组基向量并把后一组送到零，在非零空间中，按矩阵表示逐列读出所述矩阵。又 $P^2-P=0$，故 $x(x-1)$ 属于零化理想，由算子极小多项式的整除判据即得结论。零空间上恒等算子就

> 续见 proofs/imp.idempotent-diagonal.2.md
