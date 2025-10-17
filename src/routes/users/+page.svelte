<script lang="ts">
  import { getUsers } from "$lib/remote-functions/users/users.remote";
  import type { PageProps } from "./$types";

  const { data }: PageProps = $props();
  let users = $state(data?.users?.items);
  let page = $state(0);

  const handleClickMore = async () => {
    page++;
    const newUsers = await getUsers({ page });
    users.concat(newUsers.items);
  };
</script>

<div>
  <ul>
    {#each users as user (user.name)}
      <li>{user.name}</li>
    {/each}
  </ul>
  <button onclick={handleClickMore}>More</button>
</div>
