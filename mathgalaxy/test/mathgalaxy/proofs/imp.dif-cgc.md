# 沿母线检验切平面并计算曲率
`imp.dif-cgc` · 推出 · strong 边 · 根 `../`

`def.ruled-surface` 直纹面 + `def.second-fundamental-form` 第二基本形式 + `def.first-fundamental-form` 第一基本形式 + `prop.surface-curvature-coordinates` 主曲率的坐标计算 + `prop.developable-flat` 可展曲面的零曲率判据 + `prop.surface-area-change` 曲面面积元的 Gram 公式与换卡律 → `thm.developable-iff-flat` 直纹曲面的可展判据

固定 $u$，记 $P=X_u\times X_v=a'\times b+v(b'\times b)$。正则性保证 $P\ne0$，也保证 $b\ne0$。切平面由方向 $a'+vb',b$ 张成，且都通过 $a(u)$。

若切平面沿母线不变，取两个不同参数值，对应的 $X_u$ 相减可知 $b'$ 属于该平面方向，进而 $a'$ 也在其中，故 $D=0$。反过来，$D=0$ 说明 $a',b,b'$ 张成至多二维空间。该空间包含每个参数值的两个独立切向量，故恰为共同的切平面方向。

> 续见 proofs/imp.dif-cgc.2.md
