# 用 Thom 类的纤维归一化证明自然性与直和公式
`imp.euler-class-properties` · 推出 · strong 边 · 根 `../`

`def.euler-class` Euler 类 + `def.oriented-vector-bundle` 定向向量丛 + `thm.homotopy-invariance` 同伦不变性 → `prop.euler-class-properties` Euler 类的基本性质

记 $E_0=E\setminus s(B)$，其中 $s$ 是零截面，$u_E\in H^k(E,E_0;\mathbb Z)$ 是 Thom 类。由 `def.euler-class`，它由各纤维上的限制唯一确定。以下用这一唯一性。

**自然性。** 映射 $\hat f:f^*E\to E$，$(x,v)\mapsto v$，在各纤维上是保向线性同构，并把 $(f^*E)_0$ 映入 $E_0$。所以 $\hat f^*u_E$ 在每根纤维上限制为正向生成元，由唯一性，$\hat f^*u_E=u_{f^*E}$。记 $f^*E$ 的零截面为 $s'$，则 $\hat f\circ s'=s\circ f$，于是
$$e(f^*E)=s'^*\hat f^*u_E=f^*s^*u_E=f^*e(E).$$
保向丛同构保持零截面与纤维生成元，用同样的论证得到 Euler 类不变。

**反向。** 定向反转时，各纤维的生成元变号，所以 $-u_E$ 是新定向的 Thom 类，沿零截面拉回即得。

> 续见 proofs/imp.euler-class-properties.2.md
