# 展开同伦范畴中的定义
`imp.homotopy-equivalence-criterion` · 推出 · strong 边 · 根 `../`

`def.homotopy` 同伦 + `def.homotopy-category` 同伦范畴 + `prop.homotopy-ideal` 零伦态射理想 + `def.zero-object` 零对象 → `prop.homotopy-equivalence-criterion` 同伦等价的判据

**同伦逆。** 同伦范畴中的态射是复形态射的同伦类。零伦态射构成双边理想，所以可以先复合代表再取同伦类。若 $[f]$ 可逆，取逆态射的代表 $g$，则 $[gf]=[1_K]$ 且 $[fg]=[1_L]$，即 $gf \sim 1_{K}$ 和 $fg \sim 1_{L}$。反过来，这两个同伦等式保证 $[g]$ 是 $[f]$ 的双侧逆。

**同伦平凡。** 零复形到任一复形以及反向的复形态射各只有一个，取同伦类后仍然如此，故零复形是同伦范畴的零对象。两个方向的唯一箭头在零复形上的复合自动是恒等态射，在 $K$ 上的复合则是零态射的同伦类。因此它们互逆当且仅当 $1_{K} \sim 0_{K}$。
