# 用素数阶元素排除其他素因子
`imp.p-group-order-test` · 推出 · strong 边 · 根 `../`

`prop.cyclic-model` 循环子群与元素的阶 + `thm.lagrange` Lagrange 定理 + `prop.cauchy-group-order` Cauchy 素数阶元素定理 + `thm.fundamental-arithmetic` 算术基本定理 → `prop.p-group-order-test` 有限 p 群的元素阶判据

若 $|G|=p^n$，则每个元素的阶就是它生成的循环子群的阶，由 Lagrange 定理整除 $p^n$，由素因数分解的唯一性只能是 $p$ 的幂。反过来，若有素数 $q\ne p$ 整除 $|G|$，则 Cauchy 素数阶元素定理给出阶为 $q$ 的元素，与假设矛盾。故 $|G|$ 只能是 $p$ 的幂。
