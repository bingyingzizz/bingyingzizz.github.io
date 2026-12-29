# Riemann 可积　`def.riemann-integrable`
Riemann 可积与积分 $\int_a^b f$
layer 22 · 定义 · Riemann 积分 · 数学分析
[在星图里打开](../#n=def.riemann-integrable)　·　[节点索引](../index.md)

相关性质与结果 · [Riemann 可积函数的乘积仍可积](./prop.riemann-product.md)

设 $a<b$，$f$ 在 $[a, b]$ 上有界。称 $f$ **Riemann 可积**，当且仅当存在实数 $I$ 使

$$\forall \varepsilon > 0,\ \exists \delta > 0 :\ \|P\| < \delta \implies \bigl| S(f, P, \xi) - I \bigr| < \varepsilon$$

对**任意**分割 $P$ 与**任意**标记 $\xi$ 成立。此时 $I$ 唯一，记作

$$I = \int_a^b f = \int_a^b f(x)\,dx$$

约定 $\int_b^a f := -\int_a^b f$，$\int_a^a f := 0$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.riemann-integrable.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.riemann-integrable.3.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 6

> 说明见 `notes/def.riemann-integrable.md`

引用：`def.riemann-integrable`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
