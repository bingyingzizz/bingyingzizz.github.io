# 两个归零加短正合列 $0\to\mathbb{Z}\to\mathbb{R}\to T\to0$ 决定全部九格
`imp.table-from-free` · 推出 · strong 边 · 根 `../`

`prop.cond-torus-exact` 圆群的凝聚态短正合列 + `prop.rhom-ze-powers` 离散空间上自由模的导出 Hom + `prop.rhom-banach-discrete-zero` 有限维实向量群到离散群的导出 Hom 消失 + `prop.rhom-chaus-banach-zero` 紧阿贝尔群到实 Banach 空间的导出 Hom 消失 → `table.rhom-zrt` 整数群、实数群与圆群的导出 Hom

**其余四格。** 记 $D(A,B)=\operatorname{RHom}(A,B)$。将已知各格代入对应的可区别三角，利用三角中一项为零时另两项间的箭头为同构（必要时先旋转三角）得到以下同构。
- 对 $D(-,\mathbb Z)$，有 $D(T,\mathbb Z)\to0\to\mathbb Z\to D(T,\mathbb Z)[1]$，故 $D(T,\mathbb Z)\cong\mathbb Z[-1]$。
- 对 $D(-,\mathbb R)$，有 $0\to D(\mathbb R,\mathbb R)\to\mathbb R\to0$，故 $D(\mathbb R,\mathbb R)\cong\mathbb R$。
- 对 $D(\mathbb R,-)$，有 $0\to\mathbb R\to D(\mathbb R,T)\to0$，故 $D(\mathbb R,T)\cong\mathbb R$。
- 对 $D(T,-)$

> 续见 proofs/imp.table-from-free.4.md
