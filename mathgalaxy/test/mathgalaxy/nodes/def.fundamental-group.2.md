# 基本群　`def.fundamental-group`　·　续页（第 2 页）
[在星图里打开](../#n=def.fundamental-group)　·　第 1 页 [nodes/def.fundamental-group.md](./def.fundamental-group.md)

## 陈述（续）
固定基点 $x_{0} \in X$。令

$$\Omega(X, x_{0}) := \{\, \alpha : \alpha(0) = \alpha(1) = x_{0} \,\},$$

其中 $\alpha$ 取遍连续映射 $[0, 1] \to X$，这就是以 $x_0$ 为基点的全体闭道路。**基本群**的底集是它们的道路同伦类之集

$$\pi_{1}(X, x_{0}) := \Omega(X, x_{0}) \big/ \simeq_{p},$$

按 `def.path-concatenation` 的记号，乘法由拼接给出，$[\alpha][\beta] := [\alpha * \beta]$，单位元是常值道路的类 $e = [e_{x_{0}}]$，逆元是反向道路的类 $[\alpha]^{-1} = [\bar{\alpha}]$。
这些运算良定义并满足群公理，见 `prop.pi1-group`。

> 续见 [nodes/def.fundamental-group.3.md](./def.fundamental-group.3.md)
