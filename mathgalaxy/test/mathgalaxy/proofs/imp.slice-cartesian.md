# 比较对象与态射
`imp.slice-cartesian` · 推出 · strong 边 · 根 `../`

`prop.yoneda-embedding` 米田嵌入 + `def.comma-category` 逗号范畴 + `def.slice-category` 切片范畴 + `def.fibered-product` 纤维积 / 纤维余积 + `lem.yoneda` 米田引理 + `def.presheaf-cat` 预层范畴 → `prop.slice-cartesian` 切片范畴是拉回

记 $h$ 为米田嵌入，$d$ 为取定义域的遗忘函子。在足够大的宇宙内取通常范畴与函子的严格拉回。其对象和态射由配对给出，第一分量在米田嵌入下的像与第二分量在取定义域函子下的像必须相等，任一严格交换方块都有唯一的逐项配对函子。于是严格拉回 $\mathcal C\times_{\widehat{\mathcal C}}(\widehat{\mathcal C}/T)$ 的对象是 $(X,\alpha:h_X\to T)$。这也正是逗号范畴 $(h\downarrow T)$ 的对象。米田双射把它对应到 $(X,s)$，其中 $s=\alpha_X(1_X)$，反向取 $\alpha_Y(u)=T(u)(s)$。

> 续见 proofs/imp.slice-cartesian.2.md
