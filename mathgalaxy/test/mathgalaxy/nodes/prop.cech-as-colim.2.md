# Čech 上同调是沿覆盖筛的余极限　`prop.cech-as-colim`　·　续页（第 2 页）
[在星图里打开](../#n=prop.cech-as-colim)　·　第 1 页 [nodes/prop.cech-as-colim.md](./prop.cech-as-colim.md)

## 陈述（续）
设 $\mathcal{C}$ 是小景，$X \in \mathcal{C}$，$M$ 是阿贝尔预层。对 $X$ 上的筛 $R$，记 $H^{n}(R, -)$ 为预层范畴上 $\operatorname{Hom}(R, -)$ 的第 $n$ 个右导出函子。则

$$\check{H}^{n}(X, M) \cong \varinjlim_{R \in J(X)} H^{n}(R, M)$$

（沿 $X$ 上所有覆盖筛取滤过余极限）。

当 $\mathcal C$ 有纤维积时，由 `prop.cech-fixed-sieve-comparison`，每个覆盖筛的上同调可用生成该筛的覆盖族计算。因此

$$\check H^n(X,M)\cong\varinjlim_{\mathfrak X}H^n(\check C^\bullet(\mathfrak X,M)).$$

此处余极限沿所有覆盖族的加细取，且同态不依赖具体加细映射的选取。

> 续见 [nodes/prop.cech-as-colim.3.md](./prop.cech-as-colim.3.md)
