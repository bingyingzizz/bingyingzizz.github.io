# 共轭向量空间　`def.conjugate-vector-space`　·　说明
根 `../`

由标量共轭保持加法、乘法和 $1$，对 $\lambda,\mu\in\mathbb C$ 有
$$(\lambda\mu)\cdot\bar v=\overline{\bar\lambda\bar\mu v}=\lambda\cdot(\mu\cdot\bar v),\qquad (\lambda+\mu)\cdot\bar v=\overline{\bar\lambda v+\bar\mu v}=\lambda\cdot\bar v+\mu\cdot\bar v,\qquad 1\cdot\bar v=\bar v.$$
对向量和的分配律直接来自原数乘，所以 $\overline V$ 仍是复向量空间。此定义不要求有限维，也不依赖基。若 $V$ 是赋范空间，则令 $\|\bar v\|=\|v\|$ 得到共轭赋范空间；若 $V$ 为实向量空间，可直接约定 $\overline V=V$。用它可把复 Hilbert 空间的内积视作 $H\times\overline H$ 上的双线性配对，见 `thm.riesz-hilbert` 和 `def.perfect-pairing`。
