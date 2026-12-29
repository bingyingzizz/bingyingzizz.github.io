# 单纯映射　`def.simplicial-map`　·　续页（第 3 页）
[在星图里打开](../#n=def.simplicial-map)　·　第 1 页 [nodes/def.simplicial-map.md](./def.simplicial-map.md)　·　上一页 [nodes/def.simplicial-map.2.md](./def.simplicial-map.2.md)

## 陈述（续）
**诱导链映射**：在链群上定义 $f_{\#} : C_{p}(K) \to C_{p}(L)$，对 $p$-单纯形 $\sigma = [v_{0}, \ldots, v_{p}]$：
若 $f(\sigma)$ 是 $p$ 维，则 $f_{\#}(\sigma) := \operatorname{sgn}(\tau)\cdot [f(v_{\tau(0)}), \ldots, f(v_{\tau(p)})]$——此时各像点互异，**按全序重排**，$\tau$ 就是这次重排的排列，$\operatorname{sgn}$ **不能丢**（$f(0) = 1, f(1) = 0$：像的顶点列是 $[1,0]$，重排成 $[0,1]$ 要乘 $-1$；不补符号则 $f_{\#}\partial \ne \partial f_{\#}$）；若 $\dim f(\sigma) < p$，则 $f_{\#}(\sigma) := 0$。再线性延拓。与边界交换的证明及诱导同态见 `prop.simplicial-map-chain`。

> 续见 [nodes/def.simplicial-map.4.md](./def.simplicial-map.4.md)
