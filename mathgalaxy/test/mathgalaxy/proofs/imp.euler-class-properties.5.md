# 用 Thom 类的纤维归一化证明自然性与直和公式
`imp.euler-class-properties` · 推出 · strong 边 · 根 `../`

`def.euler-class` Euler 类 + `def.oriented-vector-bundle` 定向向量丛 + `thm.homotopy-invariance` 同伦不变性 → `prop.euler-class-properties` Euler 类的基本性质

**非零截面。** 设 $\sigma:B\to E$ 是处处非零的截面。$(b,t)\mapsto t\sigma(b)$ 是从零截面 $s$ 到 $\sigma$ 的同伦，这里把 $s,\sigma$ 都看作 $B\to E$ 的映射。`thm.homotopy-invariance` 的证明给出奇异链之间的链同伦，对它取 $\operatorname{Hom}(-,\mathbb Z)$，得到 $s^*=\sigma^*$。设 $u_E|_E\in H^k(E;\mathbb Z)$ 是 $u_E$ 在 $H^k(E,E_0;\mathbb Z)\to H^k(E;\mathbb Z)$ 下的像，则 $e(E)=s^*(u_E|_E)=\sigma^*(u_E|_E)$。$\sigma$ 取值于 $E_0$，而 $u_E|_E$ 限制到 $E_0$ 为零，所以 $e(E)=0$。正秩平凡丛有处处非零的常值截面，故 Euler 类为零。∎
