<script lang="ts">
	import LogoCommon from "#lib/components/LogoCommon.svelte";
	import ThemeButton from "#lib/components/ThemeButton.svelte";


</script>

<div class="upside-toolbar">
    <LogoCommon />
    <div class="panel"></div>
    <ThemeButton size='medium'/>
</div>

<style>
    .upside-toolbar {
        padding-block: 4px;

        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;

        border-bottom: 2px solid var(--pale-text-color);
    }
</style>