# 伯努利数　`def.bernoulli-number`
Bernoulli 数与 Bernoulli 多项式
layer 9 · 定义 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=def.bernoulli-number)　·　[节点索引](../index.md)

相关性质与结果 · [Bernoulli 数的生成函数与多项式恒等式](./prop.bernoulli-identities.md)

**Bernoulli 数** $B_n$ 由 $B_0=1$ 与递推
$$\sum_{k=0}^{n}\binom{n+1}{k}B_k=0\qquad(n\ge1)$$
确定。每一步中 $B_n$ 的系数为 $n+1$，故能唯一解出 $B_n$。相应的 **Bernoulli 多项式**是有理系数的 `def.polynomial`，定义为
$B_n(x)=\sum_{k=0}^n\binom{n}{k}B_k x^{n-k}.$

## 它能推出什么 / 谁在用它
- 被 [`prop.bernoulli-identities`](../nodes/prop.bernoulli-identities.md) Bernoulli 数的生成函数与多项式恒等式 用

- …另有出边，续页见 [第 3 页](./def.bernoulli-number.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.bernoulli-number.2.md)

refs: Graham–Knuth–Patashnik, Concrete Mathematics, Ch. 6

> 说明见 `notes/def.bernoulli-number.md`

引用：`def.bernoulli-number`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
