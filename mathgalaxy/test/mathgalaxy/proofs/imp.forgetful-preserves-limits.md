# 相容族对逐坐标运算封闭
`imp.forgetful-preserves-limits` · 推出 · strong 边 · 根 `../`

`prop.limit-construction` 极限的构造 + `thm.arbitrary-product` 任意族笛卡尔积存在 + `def.equational-algebra` 由恒等式定义的代数结构 → `prop.forgetful-preserves-limits` 代数遗忘函子创建极限

集合中任意小积存在，等化子取两张映射取值相同的子集。用积与等化子的构造得到底集极限
$$L=\{(a_i)_i\in\prod_i UD(i):UD(\alpha)(a_i)=a_j\ \text{for every } \alpha:i\to j\}.$$
逐坐标施行任意基本运算。由于 $D(\alpha)$ 是同态，运算后仍满足各条相容等式。零元运算也给出相容的常数族。恒等式逐坐标成立，各投影都是同态。反过来，投影联合区分元素，故这些运算已被投影唯一确定。

> 续见 proofs/imp.forgetful-preserves-limits.2.md
