# Jacobi 行列式同号 $\iff$ 处处非零的最高次形式
`imp.mf-volume-form-orientation` · 推出 · strong 边 · 根 `../`

`prop.connected-image-closure` 连通的像与闭包 + `def.orientable-manifold` 可定向流形 + `def.volume-form` 体积形式 + `def.form-on-manifold` 微分形式 + `thm.smooth-partition-unity` 光滑单位分解 → `prop.volume-form-orientation` 体积与定向

故 $f_{\alpha}=f_{\beta}\det(\partial y/\partial x)$，$\det(\partial y/\partial x) = f_{\alpha}/f_{\beta} > 0$ —— 这是定向图册。

**「同一个定向」的判据。** 处处非零的 $\omega_{1}, \omega$ 满足 $\omega_{1} = f\omega$，$f$ 处处非零。事实上局部以两形式的坐标系数相除就得到光滑比值；换卡时两个系数同乘同一非零行列式，比值不变，所以能拼接。

$f > 0$ 处处成立时，$\omega_{1}$、$\omega$ 在每张卡上同号，给出同一个定向；$f < 0$ 处处成立时给出相反定向；

> 续见 proofs/imp.mf-volume-form-orientation.6.md
