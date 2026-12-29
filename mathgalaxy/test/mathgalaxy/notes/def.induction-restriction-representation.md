# 诱导表示与限制表示　`def.induction-restriction-representation`　·　说明
根 `../`

从各左陪集 $gH$（不要求子群正规）选代表 $t$。每个群元素唯一写成 $th$，故作为右 $F[H]$ 模，$F[G]=\bigoplus_t tF[H]$，底向量空间 $F[G]\otimes_{F[H]}W\cong\bigoplus_t W$。因此上面的维数结论成立，且选代表时可取 $1$ 对应 $H$，说明 $w\mapsto1\otimes w$ 单射。定义本身不要求有限群、有限指数或有限维；任意指数时用有限支撑外直和而非积。有关左伴随的自然同构见 `prop.frobenius-reciprocity`。
诱导不是任意把已有 $H$ 作用扩张到 $G$；仅有维数相等也不足以判定诱导。例如 $H=\{1\}$、非平凡有限群 $G$ 时，$W=F$ 的诱导为左正则表示，而同维平凡表示与之不同。
Etingof 讲义先用函数模型 $\operatorname{Hom}_{F[H]}(F[G],W)$，这是一般群的余诱导（其中 $F[G]$ 取左 $F[H]$ 模）；有限群时该模型和上述诱导同构，见其 §4.10 的 Exercise (d)。不能把这一有限情形直接推广到无限指数。
有限指数且有限维时，诱导表示的迹可按不动左陪集求和，见 

> 续见 notes/def.induction-restriction-representation.2.md
