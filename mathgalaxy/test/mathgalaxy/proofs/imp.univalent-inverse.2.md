# 比较局部重数，再取逆映射差商
`imp.univalent-inverse` · 推出 · strong 边 · 根 `../`

`thm.open-mapping` 开映射定理 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.rouche` Rouché 定理 + `thm.evt` 最值定理 → `prop.univalent-inverse` 全纯单射到像上双全纯

由 `thm.open-mapping`，像是开集且逆映射连续。写 $y_0=f(z_0)$，当 $y\to y_0$ 时 $z=f^{-1}(y)\to z_0$，故
$$\frac{f^{-1}(y)-f^{-1}(y_0)}{y-y_0}
=\left(\frac{f(z)-f(z_0)}{z-z_0}\right)^{-1}\longrightarrow\frac1{f'(z_0)}.$$
这验证了 `def.biholomorphic` 的逆向条件。
