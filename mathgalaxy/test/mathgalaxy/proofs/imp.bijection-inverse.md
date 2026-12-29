# 将双射的有序对交换两坐标
`imp.bijection-inverse` · 推出 · strong 边 · 根 `../`

`def.bijection` 单射 / 满射 / 双射 + `def.rel` 关系 → `prop.bijection-inverse` 双射与双侧逆

若 $f$ 双射，对每个 $b\in B$，满射性给出 $a$ 使 $f(a)=b$，单射性保证 $a$ 唯一。故逆关系是映射 $g$，且 $g(f(a))=a$、$f(g(b))=b$。这两个等式也说明 $g$ 满且单。若 $h$ 也是逆，则 $h=h\circ(f\circ g)=(h\circ f)\circ g=g$。

反之，若有双侧逆 $g$，在 $f(a)=f(a')$ 两边作用 $g$ 得 $a=a'$，而每个 $b=f(g(b))$ 都有原像。
