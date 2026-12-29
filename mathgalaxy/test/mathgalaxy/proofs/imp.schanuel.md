# 两个投射满射的纤维积
`imp.schanuel` · 推出 · strong 边 · 根 `../`

`def.projective-object` 投射 / 内射对象 + `def.module` 模 + `def.fibered-product` 纤维积 / 纤维余积 + `prop.split-exact-biproduct` 分裂引理 → `lem.schanuel` 合冲比较引理

**构造 `def.fibered-product`。** 令 $X$ 是 $\pi$ 与 $\pi_{1}$ 的**纤维积**（拉回）
$$X := \{\, (x, x_{1}) \in P \oplus P_{1} : \pi(x) = \pi_{1}(x_{1}) \,\}.$$
由 `def.module` 的逐坐标运算和两映射的线性，这个集合是子模。两个投影给出交换图，而 $\pi_{1}$ 满、$\pi$ 满分别是「$X \to P$ 满」与「$X \to P_{1}$ 满」的原因。逐条读核：
- $\ker(X \to P_{1}) = \{\, (x, 0) : \pi(x) = 0 \,\} \cong K$；
- $\ker(X \to P) = \{\, (0, x_{1}) : \pi_{1}(x_{1}) = 0 \,\} \cong K_{1}$。
于是得到两条短正合列 $0 \to K \to X \to P_{1} \to 0$ 与 $0 \to K_{1} \to X \to P \to 0$。

> 续见 proofs/imp.schanuel.2.md
