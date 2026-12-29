# 拉回丛　`def.pullback-bundle`　·　续页（第 3 页）
[在星图里打开](../#n=def.pullback-bundle)　·　第 1 页 [nodes/def.pullback-bundle.md](./def.pullback-bundle.md)　·　上一页 [nodes/def.pullback-bundle.2.md](./def.pullback-bundle.2.md)

## 陈述（续）
设 $\Phi_\alpha$ 与 $\Phi_\beta$ 是 $E$ 在 $U_\alpha$ 与 $U_\beta$ 上逐纤维线性的局部平凡化，转移函数为 $g_{\alpha\beta}$，则 $f^*E$ 在 $f^{-1}(U_\alpha)$ 与 $f^{-1}(U_\beta)$ 上有相应的平凡化，转移函数为 $g_{\alpha\beta}\circ f$。$f^{-1}(U_\alpha)$ 上的平凡化及其逆为
$$(x,e)\longmapsto\bigl(x,\operatorname{pr}_2\Phi_\alpha(e)\bigr),\qquad(x,v)\longmapsto\bigl(x,\Phi_\alpha^{-1}(f(x),v)\bigr).$$
两者都连续，前者在每根纤维上线性，故 $f^*E$ 是秩 $k$ 的拓扑向量丛。

当 $E$ 为光滑向量丛、$f$ 为光滑映射时，这一构造给出光滑拉回丛，光滑结构见 `prop.pullback-bundle-smooth`。

> 续见 [nodes/def.pullback-bundle.4.md](./def.pullback-bundle.4.md)
