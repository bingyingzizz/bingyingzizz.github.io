# 换元积分　`prop.integration-substitution`
换元公式
layer 32 · 命题 · Riemann 积分 · 数学分析
[在星图里打开](../#n=prop.integration-substitution)　·　[节点索引](../index.md)

设 $\varphi : [\alpha, \beta] \to [a, b]$ 有连续导数，$f$ 在 $[a, b]$ 上连续。则

$$\int_{\alpha}^{\beta} f\bigl(\varphi(t)\bigr)\,\varphi'(t)\,dt = \int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\,dx$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.arc-length-reparametrization`](../nodes/prop.arc-length-reparametrization.md) 弧长的换参不变性
- ⇒ [`thm.change-of-variables-manifold`](../nodes/thm.change-of-variables-manifold.md) 流形上的换元公式
- ⇒ [`lem.jordan`](../nodes/lem.jordan.md) Jordan 引理

- …另有出边，续页见 [第 5 页](./prop.integration-substitution.5.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.integration-substitution.2.md)

refs: J. Lebl, Basic Analysis I, v6.3, 5.3.5

> 说明见 `notes/prop.integration-substitution.md`

引用：`prop.integration-substitution`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
