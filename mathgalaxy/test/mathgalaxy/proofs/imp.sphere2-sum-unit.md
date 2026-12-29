# 径向延拓边界同胚后拼回坐标盘
`imp.sphere2-sum-unit` · 推出 · strong 边 · 根 `../`

`prop.sphere2-closed` 二维球面是闭曲面 + `prop.sphere2-disk-complement` 球面挖盘后是闭圆盘 + `def.connected-sum` 连通和 → `prop.sphere2-sum-unit` 球面是曲面连通和的单位元

由 `prop.sphere2-closed`，球面可与 $M$ 按 `def.connected-sum` 作连通和。按 `prop.sphere2-disk-complement`，球面去盘后余下一个闭盘。把它与 $M$ 中选定的闭坐标盘分别用单位闭圆盘参数化，边界粘合就写成圆周同胚 $h$。令 $ru\mapsto rh(u)$，其中 $0\le r\le1$，$|u|=1$。此映射在原点也连续，逆由 $h^{-1}$ 同法得到。将这一延拓与 $M$ 剩余部分上的恒等映射沿边界拼合，所得同胚就把连通和送回 $M$。两片在商的粘合处取值一致，故给出连续映射；逆映射由两闭片上相容的逆映射拼成，也连续。
