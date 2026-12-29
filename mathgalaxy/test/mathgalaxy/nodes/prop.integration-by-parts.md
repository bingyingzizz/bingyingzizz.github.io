# 分部积分　`prop.integration-by-parts`
分部积分公式
layer 32 · 命题 · Riemann 积分 · 数学分析
[在星图里打开](../#n=prop.integration-by-parts)　·　[节点索引](../index.md)

设 $F, G : [a, b] \to \mathbb{R}$ 可导、$F', G'$ 可积。则

$$\int_a^b F G' = F(b)G(b) - F(a)G(a) - \int_a^b F' G$$

（写成惯用的形式：$\int_a^b u\,dv = uv\bigr|_a^b - \int_a^b v\,du$。）

## 它能推出什么 / 谁在用它
- ⇒ [`thm.taylor-integral-remainder`](../nodes/thm.taylor-integral-remainder.md) Taylor 公式（积分余项）
- ⇒ [`thm.euler-maclaurin`](../nodes/thm.euler-maclaurin.md) 欧拉–麦克劳林公式

- …另有出边，续页见 [第 4 页](./prop.integration-by-parts.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.integration-by-parts.2.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 6

> 说明见 `notes/prop.integration-by-parts.md`

引用：`prop.integration-by-parts`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
