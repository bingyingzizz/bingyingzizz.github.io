# 切丛　`def.tangent-bundle`　·　续页（第 2 页）
[在星图里打开](../#n=def.tangent-bundle)　·　第 1 页 [nodes/def.tangent-bundle.md](./def.tangent-bundle.md)

## 陈述（续）
设 $M$ 是 $n$ 维光滑流形，$TM := \bigsqcup_{p \in M} T_{p}M$（不交并），**投影** $\pi : TM \to M$ 把 $T_{p}M$ 里的元素送到 $p$。$\pi^{-1}(p) = T_{p}M$ 叫 $p$ 处的**纤维**。

切丛的局部坐标取为下式，其中 $U$ 是图卡 $\varphi$ 的定义域：

$$\Phi : \pi^{-1}(U) \longrightarrow \varphi(U) \times \mathbb{R}^{n},\qquad \Phi(v) := \bigl(\varphi(\pi(v)),\ \mathrm{d}\varphi_{\pi(v)}(v)\bigr),$$

把第一坐标用 $\varphi^{-1}$ 换回底点，即得 $U$ 上的局部平凡化。

零截面 $o:M\to TM$ 把 $p$ 送到 $0_p$。这些坐标给出的光滑结构见 `prop.tangent-bundle-smooth`。

> 续见 [nodes/def.tangent-bundle.3.md](./def.tangent-bundle.3.md)
