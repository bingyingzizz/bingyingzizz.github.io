# Lie 导数　`def.lie-derivative`　·　续页（第 2 页）
[在星图里打开](../#n=def.lie-derivative)　·　第 1 页 [nodes/def.lie-derivative.md](./def.lie-derivative.md)

## 陈述（续）
Lie 导数把张量场沿向量场的流拉回，再对时间求导，由此度量张量场在流下的变化率。

设 $X \in \mathfrak{X}(M)$，$\varphi_{t}$ 是它的（局部）流。对光滑张量场 $T$ 定义 **Lie 导数**

$$(\mathcal{L}_{X}T)_{p} := \left.\frac{\mathrm{d}}{\mathrm{d}t}\right|_{t=0}\bigl(\varphi_{t}^{\ast}T\bigr)_{p},$$

这里采用 `def.tensor-pullback`。固定 $p$ 后，取足够小的时间并缩小初值邻域，使正反两个方向的局部流均有定义。由 `thm.flow-local` 的复合公式，$\varphi_{-t}$ 在像点附近给出局部逆。于是向量场用 $(\mathrm d\varphi_t)_p^{-1}$ 拉回，函数与微分形式仍按通常的拉回定义处理。

运算公式见 `prop.lie-derivative-laws`，非零时刻的导数见 `prop.flow-lie-derivative`。

> 续见 [nodes/def.lie-derivative.3.md](./def.lie-derivative.3.md)
