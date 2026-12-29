# imp.coproduct-chaus · implication · draft translation

def.chaus + def.product + prop.chaus-reflective + prop.free-chaus-universal + prop.compact-hausdorff-closed-map ⇒ prop.coproduct-chaus

First form the topological disjoint union, then apply Stone–Čech reflection

**Universal property.** Let $Z$ be compact Hausdorff. By the disjoint union topology, a family of continuous maps $f_a:S_a\to Z$ glues uniquely to a continuous map $f:X\to Z$ since the inverse image of any open set is open in each summand. By `prop.chaus-reflective` there is a unique continuous map $\widehat f:\beta X\to Z$ satisfying $\widehat f e_X=f$. Thus $\beta X$ together with the maps $S_a\hookrightarrow X\to\beta X$ satisfies the universal property of the coproduct in $\mathbf{CHaus}$.

> continued in proofs/imp.coproduct-chaus.en.2.md
