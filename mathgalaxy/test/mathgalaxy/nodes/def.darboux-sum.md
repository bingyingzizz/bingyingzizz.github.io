# 上和与下和　`def.darboux-sum`
上和 $U(f, P)$ 与下和 $L(f, P)$
layer 21 · 定义 · Riemann 积分 · 数学分析
[在星图里打开](../#n=def.darboux-sum)　·　[节点索引](../index.md)

相关性质与结果 · [Darboux 和的夹逼与加细单调性](./prop.darboux-refinement.md)

设 $f$ 在 $[a, b]$ 上有界，$P = \{ x_0 < \cdots < x_n \}$ 是分割。记

$$M_i := \sup_{x \in I_i} f(x), \qquad m_i := \inf_{x \in I_i} f(x), \qquad \omega_i := M_i - m_i$$

（$M_i$ 是 $f$ 在第 $i$ 段上的**上确界**，$m_i$ 是下确界，$\omega_i$ 是**振幅**。）**上和**与**下和**定义为

$$U(f, P) := \sum_{i=1}^{n} M_i\,\Delta x_i, \qquad L(f, P) := \sum_{i=1}^{n} m_i\,\Delta x_i$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.darboux-sum.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.darboux-sum.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, 5.1.2–5.1.3

## 说明
上和与下和分别用每段的上确界和下确界计算，不要求在该段取到这些值。标记和的上下界与分割加细的关系见 `prop.darboux-refinement`。

引用：`def.darboux-sum`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
