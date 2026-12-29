# Taylor 级数与逐项求导两向判据
`imp.q22-holomorphic-analytic` · 推出 · strong 边 · 根 `../`

`def.complex-analytic` 解析函数 + `def.holomorphic` 全纯函数 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 → `prop.holomorphic-analytic-equivalence` 全纯与解析等价

若 $f$ 在开集上全纯，则每一点 $a$ 有一个完全包含于开集的圆盘，在该圆盘上 `thm.taylor-complex` 给出收敛且等于 $f$ 的 Taylor 级数，满足 `def.complex-analytic`。反之，若在开集的每一点附近函数都等于以该点为中心的收敛幂级数，由 `thm.complex-power-series-derivative` 可在收敛圆盘内部逐项求导，它在每一点都复可微，因而满足 `def.holomorphic`。
