# 绕数　`def.winding-number`
绕数（闭曲线关于一点的指数）
layer 25 · 定义 · 复变函数基础 · 复变函数
[在星图里打开](../#n=def.winding-number)　·　[节点索引](../index.md)

相关性质与结果 · [绕数在补集分支上恒定](./prop.winding-components.md) · [绕数的积分表示](./prop.winding-integral.md) · [绕数的同伦不变性](./thm.winding-homotopy.md)

绕数也记作 $\operatorname{Ind}(\gamma,a_0)$。逆时针一周贡献 $+1$，顺时针一周贡献 $-1$。

设 $\gamma: [a, b] \to \mathbb{C}$ 是分段光滑闭曲线，$a_0 \notin \gamma$。定义 $\gamma$ 关于 $a_0$ 的**绕数**（也叫指数）

$$n(\gamma, a_0) := \frac{1}{2\pi i}\oint_{\gamma} \frac{\mathrm{d}\zeta}{\zeta - a_0}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.winding-number.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.winding-number.3.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§17.1；Ahlfors, Complex Analysis, Ch. 4 · Complex Integration

> 说明见 `notes/def.winding-number.md`

引用：`def.winding-number`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
