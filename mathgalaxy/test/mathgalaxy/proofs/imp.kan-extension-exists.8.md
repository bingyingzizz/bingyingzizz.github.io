# 沿逗号范畴取余极限
`imp.kan-extension-exists` · 推出 · strong 边 · 根 `../`

`def.kan-extension` Kan 延拓 + `def.comma-category` 逗号范畴 + `def.limit` 极限/余极限 + `ax.choice` 选择公理 → `prop.kan-extension-exists` 有余极限时 Kan 延拓总存在

**右 Kan 延拓。** 把已证的结论用于 $F^{\mathrm{op}}:\mathcal C^{\mathrm{op}}\to\mathcal D^{\mathrm{op}}$ 与 $p^{\mathrm{op}}:\mathcal C^{\mathrm{op}}\to\mathcal C'^{\mathrm{op}}$。自然变换取反范畴后方向反转，所以 $F^{\mathrm{op}}$ 沿 $p^{\mathrm{op}}$ 的左 Kan 延拓就是 $F$ 沿 $p$ 的右 Kan 延拓。逗号范畴 $p^{\mathrm{op}}\downarrow X'$ 是 $X'\downarrow p$ 的反范畴，仍是小范畴，$\mathcal D^{\mathrm{op}}$ 中的余极限就是 $\mathcal D$ 中的极限，于是得到右延拓的公式。(三) 中的腿换到反范畴后成为投影，所以 $(p_{*}F)\circ p\to F$ 在 $X$ 处的分量就是极限在 $(X,1_{p(X)})$ 处的投影。∎
