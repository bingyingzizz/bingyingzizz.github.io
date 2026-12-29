# 何时两个函数积分处处相同　`prop.integrals-equal-iff`
$\int_E f = \int_E g$ 对一切 $E \iff f = g \text{a.e.}$
layer 33 · 命题 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=prop.integrals-equal-iff)　·　[节点索引](../index.md)

所属主题 · [集合上的积分](./def.integral-over-set.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $f, g \in L^1(\mu)$。则下列三条等价：

$$\int_E f d\mu = \int_E g d\mu\quad  \forall E \in \mathcal{M}; $$
$$\int |f - g| d\mu = 0; $$
$$f = g\quad  \mu-\text{a.e.}$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.lebesgue-radon-nikodym`](../nodes/thm.lebesgue-radon-nikodym.md) Lebesgue–Radon–Nikodym 定理

- …另有出边，续页见 [第 4 页](./prop.integrals-equal-iff.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.integrals-equal-iff.2.md)

refs: G. B. Folland, Real Analysis, 2nd ed., Proposition 2.23(b), p. 54

> 说明见 `notes/prop.integrals-equal-iff.md`

引用：`prop.integrals-equal-iff`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
